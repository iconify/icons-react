import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/><path class="iwb-cqb_s"/><path class="g028aibbt"/></g>`,
		"fallback": "fmicon:receipt-search-twotone",
	});
}

export default Component;
