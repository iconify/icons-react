import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z-97c_ejl.css';
import '../../css/n/nvx9_nbky.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/z/ze53u85za.css';
import '../../css/c/c_egdubri.css';
import '../../css/d/dutuxbc7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z-97c_ejl"/><path class="nvx9_nbky"/><path class="sxs-rfblv"/><path class="ze53u85za"/><path class="c_egdubri"/><path class="dutuxbc7a"/></g>`,
		"fallback": "kineticons:no-smoking",
	});
}

export default Component;
