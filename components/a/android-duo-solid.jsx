import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lxu_jd-zq.css';
import '../../css/t/t-hipq4rl.css';
import '../../css/r/rb2szbcsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lxu_jd-zq"/><path class="t-hipq4rl"/><path class="rb2szbcsq"/>`,
		"fallback": "pikaicons:android-duo-solid",
	});
}

export default Component;
