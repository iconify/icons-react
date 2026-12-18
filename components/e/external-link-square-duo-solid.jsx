import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w57iiwbxj.css';
import '../../css/a/aso6nx7jd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w57iiwbxj"/><path class="aso6nx7jd"/>`,
		"fallback": "pikaicons:external-link-square-duo-solid",
	});
}

export default Component;
