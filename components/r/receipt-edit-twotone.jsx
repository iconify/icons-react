import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';
import '../../css/x/xc508bcwk.css';
import '../../css/x/x084klcfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="iwb-cqb_s"/><path class="g028aibbt"/><path class="xc508bcwk"/><path class="x084klcfo"/></g>`,
		"fallback": "fmicon:receipt-edit-twotone",
	});
}

export default Component;
