import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fl78u9b5f.css';
import '../../css/l/lqud0gbbu.css';
import '../../css/y/yepoq99ye.css';
import '../../css/w/w42hzxj6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fl78u9b5f"/><path class="lqud0gbbu wm-shine"/><path class="wm-k yepoq99ye"/><path class="w42hzxj6y wm-a"/></g>`,
		"fallback": "withicons-kawaii:rocket",
	});
}

export default Component;
