import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t8qcg27oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t8qcg27oa"/>`,
		"fallback": "qingicon:circle-image",
	});
}

export default Component;
