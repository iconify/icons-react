import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fsy463l9m.css';
import '../../css/i/iw8xvmzyv.css';
import '../../css/o/o3hfuvbbg.css';
import '../../css/c/cc7jlhb_z.css';
import '../../css/u/ugzrm7bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fsy463l9m"/><path class="iw8xvmzyv wm-shine"/><path class="o3hfuvbbg wm-k"/><path class="cc7jlhb_z wm-a"/><path class="ugzrm7bka wm-deco"/></g>`,
		"fallback": "withicons-kawaii:rose",
	});
}

export default Component;
