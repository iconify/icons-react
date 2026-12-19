import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bq78m3cov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bq78m3cov"/>`,
		"fallback": "qingicon:folder-star-corner",
	});
}

export default Component;
