import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j8np3-nsw.css';
import '../../css/b/byave2bcs.css';
import '../../css/m/mj3ia-aiz.css';
import '../../css/y/yvnjre16a.css';

const viewBox = {"width":60,"height":60};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j8np3-nsw"/><path class="byave2bcs"/><path class="mj3ia-aiz"/><path class="yvnjre16a"/>`,
		"fallback": "thesvg-color:pa11y",
	});
}

export default Component;
