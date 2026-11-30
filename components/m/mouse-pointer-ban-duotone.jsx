import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r19yuzbka.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/s/sdxal4b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r19yuzbka"/><path class="tvo4jqbvm"/><path class="r19yuzbka"/><path class="tvo4jqbvm"/><path class="sdxal4b7h"/></g>`,
		"fallback": "kineticons:mouse-pointer-ban-duotone",
	});
}

export default Component;
