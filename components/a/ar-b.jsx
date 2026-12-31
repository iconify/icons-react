import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/f/f69xdk1zp.css';
import '../../css/u/uc6kddmap.css';
import '../../css/r/r44kfobnf.css';
import '../../css/f/fco3heidl.css';
import '../../css/m/mnjumyx7i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><path class="f69xdk1zp"/><path class="uc6kddmap"/><path class="r44kfobnf"/><path class="fco3heidl"/><path class="mnjumyx7i"/></g>`,
		"fallback": "circle-flags:ar-b",
	});
}

export default Component;
