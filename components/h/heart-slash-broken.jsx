import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wx46eob7m.css';
import '../../css/s/smlsnd9ei.css';
import '../../css/w/wa2_z53iv.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wx46eob7m"/><path class="smlsnd9ei"/><path class="wa2_z53iv"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:heart-slash-broken",
	});
}

export default Component;
