import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cwp7e0b6n {
  fill: var(--svg-color--0a7bff, #0a7bff);
  d: path("M25.618 9.728c-1.164 0-2.22.464-2.99 1.21l-4.91-3.514a1.715 1.715 0 0 0-1.669-2.119a1.72 1.72 0 1 0 .904 3.18l6.009 4.372a3.06 3.06 0 0 1 2.656-1.738a2.907 2.907 0 0 1 .923 5.665l.394 1.335a4.302 4.302 0 0 0-1.317-8.39");
}

.jn7q9dbvg {
  fill: var(--svg-color--9032e9, #9032e9);
  d: path("M12.558 28.453a4.26 4.26 0 0 0 1.688-2.721l5.999-.06a1.71 1.71 0 1 0-.01-1.298l-7.38.013c.195 1.057-.185 2.272-1.113 2.954a2.888 2.888 0 0 1-4.066-4.001l-1.098-.853a4.274 4.274 0 0 0 5.98 5.962");
}

.nzvuw4unq {
  fill: var(--svg-color--86c351, #86c351);
  d: path("M25.882 23.854a4.23 4.23 0 0 0-2.063-2.448l1.836-5.702q.195-.019.394-.079a1.715 1.715 0 0 0 1.104-2.15a1.715 1.715 0 0 0-2.151-1.095a1.71 1.71 0 0 0-.585 2.92L22.1 22.307a3.01 3.01 0 0 1 2.457 1.975a2.893 2.893 0 0 1-5.085 2.605l-1.145.775a4.265 4.265 0 0 0 4.789 1.557a4.265 4.265 0 0 0 2.763-5.368");
}

.p65fovb7h {
  fill: var(--svg-color--eb3d00, #eb3d00);
  d: path("M11.835 5.551a4.26 4.26 0 0 0 .246 3.208l-4.822 3.602a1.715 1.715 0 1 0 .774 1.053l5.972-4.395a3.01 3.01 0 0 1-.849-3.05a2.898 2.898 0 0 1 5.661.834l1.39.028a4.288 4.288 0 0 0-8.372-1.28");
}

.vz9zf9b6q {
  fill: var(--svg-color--00bcd4, #00bcd4);
  d: path("M3.866 17.174a4.26 4.26 0 0 0 3.115.788l1.9 5.684a1.692 1.692 0 0 0 .112 2.67a1.715 1.715 0 0 0 2.383-.362a1.706 1.706 0 0 0-1.261-2.707l-2.286-7.014a3.01 3.01 0 0 1-3.152-.172a2.874 2.874 0 0 1-.65-4.029a2.87 2.87 0 0 1 3.204-1.034L7.695 9.7a4.265 4.265 0 0 0-4.784 1.516a4.265 4.265 0 0 0 .955 5.958");
}
</style><path class="cwp7e0b6n"/><path class="p65fovb7h"/><path class="vz9zf9b6q"/><path class="nzvuw4unq"/><path class="jn7q9dbvg"/>`,
		"fallback": "vscode-icons:file-type-fastlane",
	});
}

export default Component;
