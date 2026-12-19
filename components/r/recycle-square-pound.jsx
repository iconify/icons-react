import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hpo_ftyzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hpo_ftyzs"/>`,
		"fallback": "qingicon:recycle-square-pound",
	});
}

export default Component;
