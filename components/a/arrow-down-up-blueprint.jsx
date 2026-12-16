import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ew0f7jbxr.css';
import '../../css/t/t218te2ox.css';
import '../../css/c/cr-cv5bcv.css';
import '../../css/p/p8nxj_bmt.css';
import '../../css/o/og8wcwbgu.css';
import '../../css/f/fohpd0yib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ew0f7jbxr wm-deco"/><path class="t218te2ox wm-deco"/><path class="cr-cv5bcv wm-k"/><path class="p8nxj_bmt wm-a"/><path class="og8wcwbgu wm-k"/><path class="fohpd0yib wm-a"/></g>`,
		"fallback": "withicons:arrow-down-up-blueprint",
	});
}

export default Component;
