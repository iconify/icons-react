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
		"content": `<style>.ymu60ab4j {
  fill: currentColor;
  d: path("M5.25 12a.5.5 0 0 1 0 1H4v4.5a.5.5 0 0 1-1 0V13H1.75a.5.5 0 0 1 0-1zm2.748 0c1 0 1.64.94 1.67.98a.498.498 0 0 1-.83.55c-.01-.02-.38-.53-.83-.53s-.75.31-.75.75s.18.55.9.77c.64.2 1.6.5 1.6 1.73c0 1-.75 1.75-1.75 1.75h-.01c-.999 0-1.639-.928-1.67-.97a.5.5 0 0 1 .83-.55c.01.014.376.52.83.52c.46 0 .75-.31.75-.75s-.18-.55-.9-.77c-.64-.2-1.6-.5-1.6-1.73c.01-1 .76-1.75 1.76-1.75M10 6.5A1.5 1.5 0 0 0 11.5 8H16v8.5a1.5 1.5 0 0 1-1.5 1.5h-4.364a2.75 2.75 0 0 0 .615-1.75c0-.8-.28-1.36-.65-1.76c.67-.47.86-1.39.4-2.07c-.44-.65-1.35-1.42-2.5-1.42c-.61 0-1.168.192-1.62.518A1.5 1.5 0 0 0 5.25 11H4V3.5A1.5 1.5 0 0 1 5.5 2H10zm5.75.5H11.5a.5.5 0 0 1-.5-.5V2.25z");
}
</style><path class="ymu60ab4j"/>`,
		"fallback": "fluent:document-ts-20-filled",
	});
}

export default Component;
