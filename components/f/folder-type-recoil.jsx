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
		"content": `<style>.b0xutxbci {
  fill: var(--svg-color--8ab3dd, #8ab3dd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 4.2h-8.2l1.1-2.1h7.1z");
}

.u0vjoj74u {
  fill: var(--svg-color--007af4, #007af4);
  stroke: var(--svg-color--007af4, #007af4);
  stroke-width: var(--svg-stroke-width--0-02px, 0.02px);
  d: path("m23.56 18.72l.46-.06l1.18-.11l-1.6-1.76a2.8 2.8 0 0 1-.76-1.94h-1.32c0 1.05.39 2.06 1.1 2.83zm4.15 2.58l-.36.05l-1.28.12l1.6 1.76a2.8 2.8 0 0 1 .75 1.93h1.33a4.3 4.3 0 0 0-1.1-2.83zm-2.02 8.66a1.7 1.7 0 0 1-.66-3.26v-.64c0-.68-.5-1.28-1.2-1.35l-.19-.02a2.55 2.55 0 0 1-.97-4.72a4 4 0 0 1 1.43-.47l3.05-.28a2 2 0 0 0 .86-.29c.57-.31.67-.85.58-1.26s-.4-.86-1-.93l-.2-.05a2.7 2.7 0 0 1-2.4-2.68v-.72a1.7 1.7 0 1 1 1.35.02v.7c0 .68.52 1.26 1.2 1.35l.21.02c1.09.15 1.94.93 2.16 2.02s-.25 2.15-1.21 2.7q-.66.4-1.43.46l-3.04.29a2 2 0 0 0-.87.28c-.55.31-.66.85-.57 1.27s.39.86 1.01.94l.21.03a2.7 2.7 0 0 1 2.38 2.69v.65a1.7 1.7 0 0 1-.7 3.24");
}
</style><path class="b0xutxbci"/><path class="u0vjoj74u"/>`,
		"fallback": "vscode-icons:folder-type-recoil",
	});
}

export default Component;
