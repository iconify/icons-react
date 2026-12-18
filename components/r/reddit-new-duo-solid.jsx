import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kko39l_cl.css';
import '../../css/s/s39lsfi6a.css';
import '../../css/f/f1c3seb2w.css';
import '../../css/x/xw6bkbcwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kko39l_cl"/><path class="s39lsfi6a"/><path class="f1c3seb2w"/><path class="xw6bkbcwv"/>`,
		"fallback": "pikaicons:reddit-new-duo-solid",
	});
}

export default Component;
