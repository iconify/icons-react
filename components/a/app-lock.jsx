import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bt1fb2b-p.css';
import '../../css/b/bjnau_7ip.css';
import '../../css/l/ls5jzjbsw.css';
import '../../css/z/zjyowacfw.css';
import '../../css/x/xhowx-bcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bt1fb2b-p"/><rect class="bjnau_7ip"/><rect class="ls5jzjbsw"/><rect class="zjyowacfw"/><path class="xhowx-bcx"/></g>`,
		"fallback": "nodo:app-lock",
	});
}

export default Component;
