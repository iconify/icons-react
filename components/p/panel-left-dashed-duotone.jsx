import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qjnftrbrh.css';
import '../../css/v/vawtuv4qt.css';
import '../../css/c/ckjnewbsv.css';
import '../../css/f/f1bvklbzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="qjnftrbrh"/><path class="vawtuv4qt"/><path class="ckjnewbsv"/><path class="f1bvklbzv"/></g>`,
		"fallback": "kineticons:panel-left-dashed-duotone",
	});
}

export default Component;
