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
		"content": `<style>.sz2--jb2a {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("m29.5 10.04l-.07-.18a7.64 7.64 0 0 0-10.07-4.08a8 8 0 0 0-2.29 1.49V7c0-.91-.73-1.65-1.64-1.65H3.89a1.65 1.65 0 0 0 0 3.3h9.07L2.32 22.96q-.31.44-.32.98v1.07c0 .91.74 1.65 1.65 1.65h12.27c.87 0 1.58-.67 1.64-1.52a7.8 7.8 0 0 0 4.79 1.67q2.38 0 4.25-1.28q1.5-1.02 2.38-2.56c.49-.85.83-1.53.72-2.17c-.1-.56-.41-1.14-1.36-1.39c-.34 0-.8.1-1.07.29q-.4.27-.57.74l-.27.54a4.4 4.4 0 0 1-4.08 2.6a4.5 4.5 0 0 1-3.15-1.3q-.6-.6-.95-1.42a4 4 0 0 1-.36-1.7v-1.45h10.33s.89-.09 1.27-.45c.56-.51.5-1.25.5-1.25s-.02-2.96-.19-4.42a21 21 0 0 0-.3-1.56M6.12 23.38l8.6-11.6q-.06.52-.06 1.05v6.34a7.3 7.3 0 0 0 1.29 4.2zm20.7-8.89h-8.93v-1.66a4.3 4.3 0 0 1 1.3-3.12a4.4 4.4 0 0 1 4.88-.96q.83.35 1.42.96q.6.61.96 1.42t.36 1.7z");
}
</style><path class="colorfff svgShape sz2--jb2a"/>`,
		"fallback": "vscode-icons:file-type-zenodo",
	});
}

export default Component;
