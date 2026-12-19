import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/amn-08b3j.css';
import '../../css/o/ojlosccou.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c4kvhre8u.css';
import '../../css/p/pnfcfrbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="amn-08b3j"/><path class="ojlosccou"/><g class="n52mgrb1s"><path class="c4kvhre8u"/><path class="pnfcfrbkq"/></g></g>`,
		"fallback": "fmicon:quote-down-twotone",
	});
}

export default Component;
