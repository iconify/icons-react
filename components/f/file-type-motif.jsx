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
		"content": `<style>.awe4e-ugq {
  stop-color: var(--svg-color--9e2990, #9e2990);
}

.njz-42b7x {
  stop-color: var(--svg-color--eb4a54, #eb4a54);
}

.vngnh1xnq {
  fill-rule: evenodd;
  d: path("M10.2 6.2c-1.1-1.4-3.3-.6-3.5 1.2L5.5 21.2c-.2 2.1 1.4 4 3.5 4.2l12.1 1c2.1.2 4-1.4 4.2-3.5l1.2-13.8c.2-1.8-2-2.9-3.4-1.8l-3.4 2.8c-.4.3-.6.5-.7.7s-.1.4-.1.6c.1.2.2.4.6.7l.7.8c3.2 3.7.2 9.3-4.7 8.9h-.6c-4.8-.5-6.7-6.5-3.1-9.6l.8-.7c.4-.3.6-.5.7-.7s.1-.4.1-.6c-.1-.2-.2-.4-.6-.7zm7.5 1.3c-.4.3-.6.5-.7.6c-.2 0-.4 0-.6-.1s-.4-.3-.7-.7L12.9 4a5.45 5.45 0 0 0-9.6 3.1L2 21c-.4 4 2.6 7.5 6.6 7.9l12.1 1c4 .4 7.5-2.6 7.9-6.6L30 9.4c.5-4.8-5.2-7.7-8.9-4.7zm-.6 6.9c-.3-.4-.5-.6-.7-.7s-.4-.1-.6-.1c-.2.1-.4.2-.7.6l-.8.7c-1.4 1.1-.7 3.4 1.1 3.5l.7.1c1.8.2 2.9-2 1.8-3.4z");
}
</style><g transform="translate(.21 .09)scale(.98666)"><linearGradient id="SVGWqOetQfh" x1="285.9" x2="307.34" y1="422.94" y2="415.16" gradientTransform="translate(-281.5 -403)" gradientUnits="userSpaceOnUse"><stop offset="0" class="njz-42b7x"/><stop offset="1" class="awe4e-ugq"/></linearGradient><path fill="url(#SVGWqOetQfh)" clip-rule="evenodd" class="vngnh1xnq"/></g>`,
		"fallback": "vscode-icons:file-type-motif",
	});
}

export default Component;
