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
		"content": `<style>.goplg6baf {
  fill: var(--svg-color--7fa4cc, #7fa4cc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.isix93pmq {
  fill: var(--svg-color--0366d6, #0366d6);
  d: path("m11.87 15.26l7.78-5.1a1.6 1.6 0 0 1 1.75 0l7.78 5.1a1.6 1.6 0 0 1 .72 1.34v6.6a1.6 1.6 0 0 1-.72 1.34l-7.78 5.1a1.6 1.6 0 0 1-1.75 0l-7.78-5.1a1.6 1.6 0 0 1-.72-1.34v-6.6a1.6 1.6 0 0 1 .72-1.34");
}

.pgv9n70mc {
  fill: var(--svg-color--7fa4cc, #7fa4cc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.x8ilql31f {
  fill: var(--svg-color--fff, #fff);
  d: path("M25.94 19.9h-.42v-2.5a.63.63 0 0 0-.62-.62h-3.12v-2.3a.2.2 0 0 0-.21-.2H20.1a.2.2 0 0 0-.21.2v1.46a.2.2 0 0 0 .2.21h1.05v.63h-5a.63.63 0 0 0-.62.62v2.5h-.42a.2.2 0 0 0-.21.2v2.1a.2.2 0 0 0 .2.2h.43v1.25a.6.6 0 0 0 .62.63h8.75a.63.63 0 0 0 .63-.63V22.4h.41a.2.2 0 0 0 .21-.2v-2.1a.2.2 0 0 0-.2-.2m-6.23.5l-1.3 1.3a.25.25 0 0 1-.36 0l-.8-.79a.25.25 0 0 1 0-.36l.27-.26a.25.25 0 0 1 .36 0l.34.34l.87-.86a.25.25 0 0 1 .35 0l.27.26a.25.25 0 0 1 0 .36m4.17 0l-1.31 1.31a.25.25 0 0 1-.36 0l-.79-.79a.25.25 0 0 1 0-.36l.27-.26a.25.25 0 0 1 .36 0l.34.34l.86-.86a.25.25 0 0 1 .36 0l.27.26a.25.25 0 0 1 0 .36");
}
</style><path class="goplg6baf"/><path class="pgv9n70mc"/><path class="isix93pmq"/><path class="x8ilql31f"/>`,
		"fallback": "vscode-icons:folder-type-dependabot-opened",
	});
}

export default Component;
