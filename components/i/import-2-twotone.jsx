import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhyx2vbqt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ib164qb-i.css';
import '../../css/x/xl742sbow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhyx2vbqt"/><g class="n52mgrb1s"><path class="ib164qb-i"/><path class="xl742sbow"/></g></g>`,
		"fallback": "fmicon:import-2-twotone",
	});
}

export default Component;
