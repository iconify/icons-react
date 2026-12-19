import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lixmjfa7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lixmjfa7w"/>`,
		"fallback": "qingicon:layout-gallery",
	});
}

export default Component;
