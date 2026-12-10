import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r3r1dbs8y.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r3r1dbs8y"/>`,
		"fallback": "pullo:flute-fill",
	});
}

export default Component;
