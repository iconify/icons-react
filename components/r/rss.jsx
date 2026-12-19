import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hstdw2bow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hstdw2bow"/>`,
		"fallback": "qingicon:rss",
	});
}

export default Component;
