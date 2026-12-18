import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/od9ozxo2q.css';
import '../../css/f/f64h1kbgb.css';
import '../../css/p/py7j7n0mq.css';
import '../../css/e/e12zghb2l.css';
import '../../css/b/b54itqbfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="od9ozxo2q"/><path class="f64h1kbgb"/><path class="py7j7n0mq"/><path class="e12zghb2l"/><path class="b54itqbfk"/></g>`,
		"fallback": "biskit:certificate",
	});
}

export default Component;
