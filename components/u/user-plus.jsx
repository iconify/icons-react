import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d7yoyk_pj.css';
import '../../css/i/iio59dbya.css';
import '../../css/j/jh1gmkbrc.css';
import '../../css/v/v289z5y_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="d7yoyk_pj"/><path class="iio59dbya"/><path class="jh1gmkbrc"/><path class="v289z5y_u"/></g>`,
		"fallback": "matita:user-plus",
	});
}

export default Component;
