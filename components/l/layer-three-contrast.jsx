import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dae7ifnrj.css';
import '../../css/b/bkn-7q-dd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dae7ifnrj"/><path class="bkn-7q-dd"/>`,
		"fallback": "pikaicons:layer-three-contrast",
	});
}

export default Component;
