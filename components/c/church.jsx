import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/ihmi8ubeb.css';
import '../../css/c/c7pc-j3st.css';
import '../../css/g/g8pns2w8m.css';
import '../../css/o/o2rbmpbwc.css';
import '../../css/o/ofyikmbvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ihmi8ubeb"/><path class="c7pc-j3st"/><path class="g8pns2w8m"/><path class="o2rbmpbwc"/><path class="ofyikmbvl"/></g>`,
		"fallback": "matita:church",
	});
}

export default Component;
