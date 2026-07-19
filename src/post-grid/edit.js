import { useBlockProps, InspectorControls } from "@wordpress/block-editor";
import { useSelect } from "@wordpress/data";
import { store } from "@wordpress/core-data";
import { PanelBody, RangeControl } from "@wordpress/components";

import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const { numberOfPosts } = attributes;

	const posts = useSelect((select) => {
		return select(store).getEntityRecords("postType", "post", {
			per_page: numberOfPosts,
			_embed: true,
		});
	});

	console.log("posts :>> ", posts);

	const blockProps = useBlockProps();
	if (!posts) {
		return (
			<div {...blockProps}>
				<p>Cargando...</p>
			</div>
		);
	}

	if (posts.length === 0) {
		return (
			<div {...blockProps}>
				<p>No hay articulos creados!.</p>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title="Configuración de la grilla" initialOpen={true}>
					<RangeControl
						label="Número de articulos a mostrar"
						value={numberOfPosts}
						onChange={(value) => setAttributes({ numberOfPosts: value })}
						min={1}
						max={12}
					/>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				{posts.map((post) => {
					const featurImg =
						post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
					const authorName = post._embedded?.author?.[0]?.name;
					const authorAvatar = post._embedded?.author?.[0]?.avatar_urls?.["24"];

					const date = post.date;

					const formattedDate = new Date(date).toLocaleDateString("es-ES", {
						month: "long",
						year: "numeric",
					});

					return (
						<article key={post.id} className="card-post">
							{featurImg && (
								<img src={featurImg} alt="featurImg" className="img-card" />
							)}
							<div className="card-content">
								<div className="meta-card">
									<div className="autor-card">
										{authorAvatar && (
											<img
												src={authorAvatar}
												alt={authorName}
												className="avatar"
											/>
										)}
										<span>{authorName}</span>
									</div>
									<span className="card-date">{formattedDate}</span>
								</div>
								<h3 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />

								<div
									dangerouslySetInnerHTML={{
										__html: post.excerpt.rendered.slice(0, 70),
									}}
									className="card-excerpt"
								/>

								<span className="link-card">Leer más...</span>
							</div>
						</article>
					);
				})}
			</div>
		</>
	);
}
