import { RichText, useBlockProps } from "@wordpress/block-editor";

import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const { message } = attributes;

	const blockProps = useBlockProps();

	return (
		<div {...blockProps}>
			<RichText
				tagName="p"
				value={message}
				onChange={(newText) => setAttributes({ message: newText })}
				placeholder="Escribe algo aqui..."
			/>
		</div>
	);
}
