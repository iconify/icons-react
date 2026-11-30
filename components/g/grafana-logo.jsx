import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqoh34hvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqoh34hvk"/>`,
		"fallback": "kineticons:grafana-logo",
	});
}

export default Component;
