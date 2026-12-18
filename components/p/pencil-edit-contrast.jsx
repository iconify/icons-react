import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dybgbnb2o.css';
import '../../css/g/ghtlj_brh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dybgbnb2o"/><path class="ghtlj_brh"/>`,
		"fallback": "pikaicons:pencil-edit-contrast",
	});
}

export default Component;
