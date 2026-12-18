import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/agf0ogbcb.css';
import '../../css/j/jb0x3wpnm.css';
import '../../css/x/xcanhpb7t.css';
import '../../css/e/e4cqf0vhu.css';
import '../../css/y/yomyqt9tw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="agf0ogbcb"/><circle class="jb0x3wpnm"/><rect class="xcanhpb7t"/><rect class="e4cqf0vhu"/><line x1="8.25" x2="10.25" y1="9.85" y2="9.85"/><circle class="yomyqt9tw"/><line x1="13.75" x2="15.75" y1="9.85" y2="9.85"/></g>`,
		"fallback": "nodo:handcuffs",
	});
}

export default Component;
