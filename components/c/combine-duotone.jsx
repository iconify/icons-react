import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/s6q77mbbj.css';
import '../../css/y/ya27mqxgj.css';
import '../../css/p/pd1qjc14q.css';
import '../../css/g/ghh1shb-b.css';
import '../../css/z/zll8bccxy.css';
import '../../css/t/t_v7y5b8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="s6q77mbbj"/><path class="ya27mqxgj"/><path class="pd1qjc14q"/><path class="ghh1shb-b"/><path class="zll8bccxy"/><path class="t_v7y5b8c"/></g>`,
		"fallback": "kineticons:combine-duotone",
	});
}

export default Component;
