import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_veq-bmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t_veq-bmy"/>`,
		"fallback": "qingicon:layout-2-columns-right",
	});
}

export default Component;
