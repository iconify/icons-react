import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/ecl9mibod.css';
import '../../css/d/d1sqlf79m.css';
import '../../css/i/i93ra073t.css';
import '../../css/p/psepcqbca.css';
import '../../css/f/f6nkrbblw.css';
import '../../css/c/cpfn9_b1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ecl9mibod wm-shadow"/><path class="d1sqlf79m"/><path class="i93ra073t"/><path class="psepcqbca"/><path class="f6nkrbblw"/><path class="cpfn9_b1c"/></g>`,
		"fallback": "withicons-retro:shield-ban",
	});
}

export default Component;
