import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvep1hbek.css';
import '../../css/i/ihkhu0buj.css';
import '../../css/u/uf8qu145i.css';
import '../../css/l/l91wv4_bo.css';
import '../../css/o/o7xzp9b7h.css';
import '../../css/k/knr3nvb2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pvep1hbek"/><path class="ihkhu0buj"/><path class="uf8qu145i"/><path class="l91wv4_bo"/><path class="o7xzp9b7h"/><path class="knr3nvb2y"/></g>`,
		"fallback": "biskit:presentation-chart",
	});
}

export default Component;
