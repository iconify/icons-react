import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbt-bl3yq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbt-bl3yq"/>`,
		"fallback": "qingicon:lock-dots",
	});
}

export default Component;
