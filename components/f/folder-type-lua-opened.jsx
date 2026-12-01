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
		"content": `<style>.b4r-qdbgi {
  fill: var(--svg-color--6464d2, #6464d2);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.dxz7qxbjf {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.99 15.7a2.35 2.35 0 1 0 4.7 0a2.35 2.35 0 1 0-4.7 0m-3.14 7.33v-.59h-2.59v-4.67h-.68v5.26zm3.61 0v-3.78h-.6v2.09c0 .77-.4 1.27-1.03 1.27a.7.7 0 0 1-.78-.74v-2.62h-.6v2.86c0 .62.47 1.02 1.2 1.02a1.4 1.4 0 0 0 1.27-.69v.59zm4.4-.02v-.45l-.13.01q-.33 0-.33-.3v-2.09q-.01-1.03-1.43-1.04c-.91 0-1.47.35-1.51 1.23h.61q.05-.68.89-.67q.82.01.84.56v.16c0 .25-.15.35-.62.41a5 5 0 0 0-1.22.23a1 1 0 0 0-.67.99c0 .68.48 1.08 1.25 1.08a1.8 1.8 0 0 0 1.28-.55a.64.64 0 0 0 .62.5a2 2 0 0 0 .41-.08m-1.04-1.28a1.03 1.03 0 0 1-1.14.89c-.47 0-.75-.17-.75-.58c0-.39.27-.57.91-.66a3 3 0 0 0 .98-.21z");
}

.jghl_k-1h {
  fill: var(--svg-color--navy, navy);
  d: path("M11.01 19.02a8.02 8.02 0 1 0 16.03 0a8.02 8.02 0 1 0-16.03 0m13.68-8.01a2.35 2.35 0 1 0 4.7 0a2.35 2.35 0 1 0-4.7 0");
}

.t_6h-lbha {
  fill: none;
  stroke: var(--svg-color--gray, gray);
  stroke-dasharray: 0.9;
  stroke-width: var(--svg-stroke-width--0-25px, 0.25px);
  d: path("M28.25 14.31a10.37 10.37 0 1 1-2.85-3.46");
}

.woas2jb-j {
  fill: var(--svg-color--6464d2, #6464d2);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="b4r-qdbgi"/><path class="woas2jb-j"/><path class="t_6h-lbha"/><path class="jghl_k-1h"/><path class="dxz7qxbjf"/>`,
		"fallback": "vscode-icons:folder-type-lua-opened",
	});
}

export default Component;
