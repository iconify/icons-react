import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ia6180bor.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qj4o45v7s.css';
import '../../css/u/u5yyu25eb.css';
import '../../css/d/de4j76vrj.css';
import '../../css/z/z62jm3bhu.css';
import '../../css/u/umdyzryrn.css';
import '../../css/g/g2q1g6bpj.css';
import '../../css/i/ikcfnfwke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ia6180bor secondary"/><g class="dt0cm9dhy primary"><path class="qj4o45v7s"/><path class="u5yyu25eb"/><path class="de4j76vrj"/><path class="z62jm3bhu"/><path class="umdyzryrn"/><path class="g2q1g6bpj"/><path class="ikcfnfwke"/></g>`,
		"fallback": "iconaut:file-share-off-duo",
	});
}

export default Component;
