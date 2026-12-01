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
		"content": `<style>.l95o9mbty {
  fill: var(--svg-color--add1ea, #add1ea);
  d: path("m17.27 25.82l-1.03-1l2.42-2.49l-2.41-2.46l1.02-1l3.4 3.46zm7.6-2.6l1.03-1l-2.42-2.49l2.41-2.46l-1.02-1l-3.39 3.46z");
}

.q1imd7ygz {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q9efswbws {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.s9u60x19o {
  cx: 21px;
  cy: 21px;
  r: 10px;
  fill: var(--svg-color--193e63, #193e63);
}
</style><path class="q9efswbws"/><path class="q1imd7ygz"/><g transform="translate(-1.1 -1.1)"><circle class="s9u60x19o"/><path class="l95o9mbty"/></g>`,
		"fallback": "vscode-icons:folder-type-devcontainer-opened",
	});
}

export default Component;
