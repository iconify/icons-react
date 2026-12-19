import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pry4do_9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pry4do_9m"/>`,
		"fallback": "qingicon:phone-arrow-up-right",
	});
}

export default Component;
