import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iutiehnit.css';
import '../../css/x/xfctsgb4i.css';
import '../../css/b/b0dxxcxea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iutiehnit"/><path class="xfctsgb4i"/><path class="b0dxxcxea"/>`,
		"fallback": "pikaicons:layer-three-solid",
	});
}

export default Component;
