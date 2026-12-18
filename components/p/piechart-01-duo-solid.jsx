import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w7d4nac2h.css';
import '../../css/z/zro_j6boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w7d4nac2h"/><path class="zro_j6boq"/>`,
		"fallback": "pikaicons:piechart-01-duo-solid",
	});
}

export default Component;
