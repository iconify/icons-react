import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kq36fqu7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kq36fqu7y"/>`,
		"fallback": "qingicon:layout-panel-bottom",
	});
}

export default Component;
