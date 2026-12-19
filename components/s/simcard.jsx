import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynph25bvj.css';
import '../../css/p/px0sh-bwa.css';
import '../../css/l/l-uvxlbgs.css';
import '../../css/d/dc1x19bet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ynph25bvj"/><path class="px0sh-bwa"/><path class="l-uvxlbgs"/><path class="dc1x19bet"/></g>`,
		"fallback": "fmicon:simcard",
	});
}

export default Component;
