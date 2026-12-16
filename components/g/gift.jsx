import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w41_5bc4c.css';
import '../../css/r/r2why-bng.css';
import '../../css/g/g539sfbvr.css';
import '../../css/z/z-_cbgbem.css';
import '../../css/a/a2g52ebsv.css';
import '../../css/z/z5qsc6boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="w41_5bc4c"/><path class="r2why-bng"/><path class="g539sfbvr wm-shine"/><path class="wm-k z-_cbgbem"/><path class="a2g52ebsv wm-a"/><path class="wm-deco z5qsc6boq"/></g>`,
		"fallback": "withicons-kawaii:gift",
	});
}

export default Component;
