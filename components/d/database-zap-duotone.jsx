import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z0fnvcgel.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/c/ceqy-90av.css';
import '../../css/m/m80x12bba.css';
import '../../css/l/lrgpo25zy.css';
import '../../css/v/vjw6ofbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z0fnvcgel"/><path class="apiw5qbyf"/><path class="apiw5qbyf"/><path class="ceqy-90av"/><path class="m80x12bba"/><path class="lrgpo25zy"/><path class="vjw6ofbcn"/></g>`,
		"fallback": "kineticons:database-zap-duotone",
	});
}

export default Component;
