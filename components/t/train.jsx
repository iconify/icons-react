import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gffrksz8o.css';
import '../../css/f/focvt7vwv.css';
import '../../css/j/jvovdxbdw.css';
import '../../css/b/be9y6lbkp.css';
import '../../css/o/o99c-bcea.css';
import '../../css/c/c6tipibwe.css';
import '../../css/b/bo7udmbok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gffrksz8o"/><path class="focvt7vwv"/><path class="jvovdxbdw"/><path class="be9y6lbkp"/><path class="o99c-bcea"/><path class="c6tipibwe"/><path class="bo7udmbok"/>`,
		"fallback": "pikaicons:train",
	});
}

export default Component;
