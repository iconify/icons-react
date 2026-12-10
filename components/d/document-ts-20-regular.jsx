import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ywfml7b4c {
  fill: currentColor;
  d: path("M5.25 12a.5.5 0 0 1 0 1H4v4.5a.5.5 0 0 1-1 0V13H1.75a.5.5 0 0 1 0-1zm2.748 0c1 0 1.64.94 1.67.98a.498.498 0 0 1-.83.55c-.01-.02-.38-.53-.83-.53s-.75.31-.75.75s.18.55.9.77c.64.2 1.6.5 1.6 1.73c0 1-.75 1.75-1.75 1.75h-.01c-.999 0-1.639-.928-1.67-.97a.5.5 0 0 1 .83-.55c.01.014.376.52.83.52c.46 0 .75-.31.75-.75s-.18-.55-.9-.77c-.64-.2-1.6-.5-1.6-1.73c.01-1 .76-1.75 1.76-1.75m2.588-10a1.5 1.5 0 0 1 1.06.44l3.914 3.914a1.5 1.5 0 0 1 .44 1.06V16a2 2 0 0 1-2 2h-3.864c.235-.288.41-.628.512-1H14a1 1 0 0 0 1-1V8h-3.5A1.5 1.5 0 0 1 10 6.5V3H6a1 1 0 0 0-1 1v7H4V4a2 2 0 0 1 2-2zM11 6.5a.5.5 0 0 0 .5.5h3.293L11 3.207z");
}
</style><path class="ywfml7b4c"/>`,
		"fallback": "fluent:document-ts-20-regular",
	});
}

export default Component;
