import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr3m0j8kt.css';
import '../../css/i/iu_mp3bgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="zr3m0j8kt"/><path clip-rule="evenodd" class="iu_mp3bgq"/>`,
		"fallback": "pikaicons:database-solid",
	});
}

export default Component;
