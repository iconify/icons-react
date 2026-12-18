import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zro_j6boq.css';
import '../../css/z/zjkk-dbnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zro_j6boq"/><path class="zjkk-dbnw"/>`,
		"fallback": "pikaicons:piechart-01-solid",
	});
}

export default Component;
