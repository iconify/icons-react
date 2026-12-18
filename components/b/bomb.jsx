import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jel-nab3s.css';
import '../../css/e/evjzkmbjp.css';
import '../../css/t/tsm46dbwn.css';
import '../../css/s/sanvfibaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jel-nab3s"/><path class="evjzkmbjp"/><path class="tsm46dbwn"/><path class="sanvfibaq"/></g>`,
		"fallback": "biskit:bomb",
	});
}

export default Component;
