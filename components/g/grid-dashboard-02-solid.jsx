import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d70xrgbyu.css';
import '../../css/v/vn-jqvqsi.css';
import '../../css/z/zim5a8bql.css';
import '../../css/e/eb7wzacyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d70xrgbyu"/><path class="vn-jqvqsi"/><path class="zim5a8bql"/><path class="eb7wzacyq"/>`,
		"fallback": "pikaicons:grid-dashboard-02-solid",
	});
}

export default Component;
