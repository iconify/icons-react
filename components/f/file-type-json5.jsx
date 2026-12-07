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
		"content": `<style>.b8u7ntbbx {
  d: path("M24.24 20.3a4 4 0 0 1-.12.92a5 5 0 0 1-.34.9a5 5 0 0 1-.5.8a4 4 0 0 1-.6.66l-1.3-.6q.1-.27.25-.53l.27-.56a4 4 0 0 0 .2-.66a3 3 0 0 0 .09-.8v-1.77h2.06l-.01 1.63");
}

.n586pbc_k {
  d: path("M8.21 19.4a1 1 0 0 1 .1-.52a1 1 0 0 1 .3-.4a1.4 1.4 0 0 1 .45-.27a2 2 0 0 1 .6-.1a2 2 0 0 1 .55.1a1 1 0 0 1 .45.27a1 1 0 0 1 .3.4a1.3 1.3 0 0 1-.01 1.02a1 1 0 0 1-.3.42a1 1 0 0 1-.44.26a2 2 0 0 1-.6.1a2 2 0 0 1-.55-.1a1.4 1.4 0 0 1-.45-.26a1.2 1.2 0 0 1-.4-.93");
}

.ua4o_12ih {
  fill: var(--svg-color--fff, #fff);
  d: path("m12.82 15.17l.67-5.68H20v2h-4.4l-.27 2.2l.26-.11l.37-.13l.46-.1a3 3 0 0 1 .5-.06a4 4 0 0 1 1.48.26a3 3 0 0 1 1.08.72a3 3 0 0 1 .66 1.17a5 5 0 0 1 .23 1.6a4 4 0 0 1-.24 1.37a3.3 3.3 0 0 1-1.9 2.03a4 4 0 0 1-1.71.32a5 5 0 0 1-1.46-.23a4 4 0 0 1-1.25-.65a3 3 0 0 1-.88-1.05a3 3 0 0 1-.32-1.38h2.58a1.5 1.5 0 0 0 .39.96a1.4 1.4 0 0 0 1.56.2a1 1 0 0 0 .4-.4a2 2 0 0 0 .2-.62a4 4 0 0 0 .07-.74a3 3 0 0 0-.1-.74a2 2 0 0 0-.28-.56a1 1 0 0 0-.5-.35a2 2 0 0 0-.7-.13a2 2 0 0 0-.52.06a2 2 0 0 0-.38.13a1 1 0 0 0-.27.2l-.2.2z");
}

.xj49dut6v {
  d: path("M6 23.34a5 5 0 0 1-1.33-.58a3 3 0 0 1-.84-.82a3 3 0 0 1-.46-1a5 5 0 0 1-.13-1.15v-1.55a2 2 0 0 0-.08-.6a1 1 0 0 0-.22-.49a1 1 0 0 0-.4-.3a1 1 0 0 0-.54-.11v-1.73a1.1 1.1 0 0 0 .94-.4a2 2 0 0 0 .3-1.1v-1.55a5 5 0 0 1 .13-1.14a3 3 0 0 1 .46-1.01A3 3 0 0 1 4.67 9a5 5 0 0 1 1.31-.58l.48 1.34a1 1 0 0 0-.49.33a2 2 0 0 0-.3.5a3 3 0 0 0-.16.64a6 6 0 0 0-.05.7v1.6a3 3 0 0 1-.33 1.37a2.4 2.4 0 0 1-1.08.98a2.4 2.4 0 0 1 1.08 1a3 3 0 0 1 .34 1.37v1.55a6 6 0 0 0 .04.74a3 3 0 0 0 .16.64a2 2 0 0 0 .3.5a1 1 0 0 0 .5.32l-.48 1.35");
}

.y58p0lbyq {
  fill: var(--svg-color--999, #999);
}
</style><path class="ua4o_12ih"/><g class="y58p0lbyq"><path id="SVGpZFYGInx" class="xj49dut6v"/><use href="#SVGpZFYGInx" transform="matrix(-1 0 0 1 32 0)"/><path class="b8u7ntbbx"/><path id="SVGPhJ1xdVs" class="n586pbc_k"/><use y="-6.09" href="#SVGPhJ1xdVs"/></g>`,
		"fallback": "vscode-icons:file-type-json5",
	});
}

export default Component;
