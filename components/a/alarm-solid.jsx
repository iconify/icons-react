import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ojug67ujn.css';
import '../../css/p/p_qjmwbld.css';
import '../../css/h/hzf89_bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ojug67ujn"/><path class="p_qjmwbld"/><path clip-rule="evenodd" class="hzf89_bbn"/>`,
		"fallback": "pikaicons:alarm-solid",
	});
}

export default Component;
