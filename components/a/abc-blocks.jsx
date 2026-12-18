import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-hdzkbep.css';
import '../../css/e/eq0kc8pgx.css';
import '../../css/j/jrsq6lqse.css';
import '../../css/v/v852bgbvj.css';
import '../../css/d/dsneaubnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="n-hdzkbep"/><rect class="eq0kc8pgx"/><rect class="jrsq6lqse"/><path class="v852bgbvj"/><line x1="10.85" x2="13.15" y1="8" y2="8"/><path class="dsneaubnf"/></g>`,
		"fallback": "nodo:abc-blocks",
	});
}

export default Component;
